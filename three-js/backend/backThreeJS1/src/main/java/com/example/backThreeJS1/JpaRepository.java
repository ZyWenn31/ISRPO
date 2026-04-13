package com.example.backThreeJS1;

import org.springframework.stereotype.Repository;

@Repository
public interface JpaRepository extends org.springframework.data.jpa.repository.JpaRepository<ShapeEntity, Long> {
}
