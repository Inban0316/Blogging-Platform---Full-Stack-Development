package com.examly.springapp.Repo;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.examly.springapp.Model.Tag;

@Repository
public interface TagRepository extends JpaRepository<Tag, Long> {
    // example: find tag by name
    Tag findByName(String name);
}
