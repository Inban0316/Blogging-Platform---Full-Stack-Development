package com.examly.springapp.Repo;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.examly.springapp.Model.Post;

@Repository
public interface PostRepository extends JpaRepository<Post, Long> {
    // example: find posts by status
    java.util.List<Post> findByStatus(String status);
}
