package com.amresh.leadflow.repository;

import com.amresh.leadflow.entity.Lead;
import com.amresh.leadflow.entity.LeadStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

public interface LeadRepository extends JpaRepository<Lead, Long> {

    Page<Lead> findByStatus(LeadStatus status, Pageable pageable);

    Page<Lead> findByAssignedToId(Long userId, Pageable pageable);

    Page<Lead> findByStatusAndAssignedToId(
            LeadStatus status,
            Long userId,
            Pageable pageable
    );
}