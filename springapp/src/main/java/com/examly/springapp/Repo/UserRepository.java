package com.examly.springapp.Repo;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.examly.springapp.Model.User;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    // you can add custom query methods here, e.g.:
    User findByEmail(String email);
}
