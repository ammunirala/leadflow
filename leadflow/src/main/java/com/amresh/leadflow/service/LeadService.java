package com.amresh.leadflow.service;

import com.amresh.leadflow.dto.*;
import com.amresh.leadflow.entity.*;
import com.amresh.leadflow.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.*;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class LeadService {

    private final LeadRepository leadRepository;
    private final LeadActivityRepository activityRepository;
    private final LeadNoteRepository noteRepository;
    private final UserRepository userRepository;

    @Transactional
    public LeadResponse createPublicLead(CreateLeadRequest request) {

        Lead lead = Lead.builder()
                .name(request.getName())
                .email(request.getEmail())
                .phone(request.getPhone())
                .company(request.getCompany())
                .message(request.getMessage())
                .status(LeadStatus.NEW)
                .build();

        Lead savedLead = leadRepository.save(lead);

        activityRepository.save(
                LeadActivity.builder()
                        .lead(savedLead)
                        .action("LEAD_CREATED")
                        .details("Lead submitted through public capture form")
                        .build()
        );

        return LeadResponse.from(savedLead);
    }

    @Transactional(readOnly = true)
    public Page<LeadResponse> getLeads(
            LeadStatus status,
            int page,
            int size,
            User currentUser
    ) {

        Pageable pageable = PageRequest.of(
                page,
                size,
                Sort.by("createdAt").descending()
        );

        Page<Lead> leads;

        if (currentUser.getRole() == Role.ADMIN) {

            if (status != null) {
                leads = leadRepository.findByStatus(status, pageable);
            } else {
                leads = leadRepository.findAll(pageable);
            }

        } else {

            if (status != null) {
                leads = leadRepository.findByStatusAndAssignedToId(
                        status,
                        currentUser.getId(),
                        pageable
                );
            } else {
                leads = leadRepository.findByAssignedToId(
                        currentUser.getId(),
                        pageable
                );
            }
        }

        return leads.map(LeadResponse::from);
    }

    @Transactional(readOnly = true)
    public LeadResponse getLead(Long id, User currentUser) {

        Lead lead = findLead(id);

        verifyAccess(lead, currentUser);

        return LeadResponse.from(lead);
    }

    @Transactional
    public LeadResponse assignLead(
            Long leadId,
            Long userId,
            User performedBy
    ) {

        if (performedBy.getRole() != Role.ADMIN) {
            throw new AccessDeniedException(
                    "Only administrators can assign leads"
            );
        }

        Lead lead = findLead(leadId);

        User member = userRepository.findById(userId)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        if (member.getRole() != Role.MEMBER) {
            throw new IllegalArgumentException(
                    "Lead can only be assigned to a MEMBER"
            );
        }

        lead.setAssignedTo(member);

        Lead savedLead = leadRepository.save(lead);

        activityRepository.save(
                LeadActivity.builder()
                        .lead(savedLead)
                        .performedBy(performedBy)
                        .action("LEAD_ASSIGNED")
                        .details(
                                "Lead assigned to " +
                                        member.getName()
                        )
                        .build()
        );

        return LeadResponse.from(savedLead);
    }

    @Transactional
    public LeadResponse updateStatus(
            Long leadId,
            LeadStatus newStatus,
            User performedBy
    ) {

        Lead lead = findLead(leadId);

        verifyAccess(lead, performedBy);

        LeadStatus oldStatus = lead.getStatus();

        if (oldStatus == newStatus) {
            return LeadResponse.from(lead);
        }

        lead.setStatus(newStatus);

        Lead savedLead = leadRepository.save(lead);

        activityRepository.save(
                LeadActivity.builder()
                        .lead(savedLead)
                        .performedBy(performedBy)
                        .action("STATUS_CHANGED")
                        .details(
                                "Status changed from " +
                                        oldStatus +
                                        " to " +
                                        newStatus
                        )
                        .build()
        );

        return LeadResponse.from(savedLead);
    }

    @Transactional
    public LeadNoteResponse addNote(
            Long leadId,
            String noteText,
            User currentUser
    ) {

        Lead lead = findLead(leadId);

        verifyAccess(lead, currentUser);

        LeadNote note = LeadNote.builder()
                .lead(lead)
                .createdBy(currentUser)
                .note(noteText)
                .build();

        LeadNote savedNote = noteRepository.save(note);

        activityRepository.save(
                LeadActivity.builder()
                        .lead(lead)
                        .performedBy(currentUser)
                        .action("NOTE_ADDED")
                        .details("A note was added to the lead")
                        .build()
        );

        return LeadNoteResponse.from(savedNote);
    }

    @Transactional(readOnly = true)
    public List<LeadNoteResponse> getNotes(
            Long leadId,
            User currentUser
    ) {

        Lead lead = findLead(leadId);

        verifyAccess(lead, currentUser);

        return noteRepository
                .findByLeadIdOrderByCreatedAtDesc(leadId)
                .stream()
                .map(LeadNoteResponse::from)
                .toList();
    }

    @Transactional(readOnly = true)
    public List<LeadActivityResponse> getActivities(
            Long leadId,
            User currentUser
    ) {

        Lead lead = findLead(leadId);

        verifyAccess(lead, currentUser);

        return activityRepository
                .findByLeadIdOrderByCreatedAtDesc(leadId)
                .stream()
                .map(LeadActivityResponse::from)
                .toList();
    }

    private Lead findLead(Long id) {

        return leadRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Lead not found"));
    }

    private void verifyAccess(
            Lead lead,
            User currentUser
    ) {

        if (currentUser.getRole() == Role.ADMIN) {
            return;
        }

        if (lead.getAssignedTo() == null ||
                !lead.getAssignedTo()
                        .getId()
                        .equals(currentUser.getId())) {

            throw new AccessDeniedException(
                    "You do not have permission to access this lead"
            );
        }
    }
}