package com.examly.springapp.repository;

import com.examly.springapp.model.BlogPost;
import com.examly.springapp.model.User;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;
import org.springframework.boot.test.autoconfigure.orm.jpa.TestEntityManager;

import java.util.Optional;
import java.util.List;

import static org.junit.jupiter.api.Assertions.*;

@DataJpaTest
class BlogPostRepositoryTest {
    @Autowired
    private BlogPostRepository repository;
    
    @Autowired
    private TestEntityManager entityManager;
    
    private User createTestUser(String name, String email) {
        User user = new User();
        user.setName(name);
        user.setEmail(email);
        user.setPassword("password");
        user.setRole(User.Role.AUTHOR);
        return entityManager.persistAndFlush(user);
    }

    @Test
    void repository_testBlogPostRepositorySave() {
        User author = createTestUser("Author", "author@test.com");
        BlogPost post = new BlogPost();
        post.setTitle("Title");
        post.setContent("Content");
        post.setAuthor(author);
        BlogPost saved = repository.save(post);
        assertNotNull(saved.getId());
        assertEquals("Title", saved.getTitle());
    }
    
    @Test
    void repository_testBlogPostRepositoryFindById() {
        User author = createTestUser("Author", "author2@test.com");
        BlogPost post = new BlogPost();
        post.setTitle("FindId");
        post.setContent("Content");
        post.setAuthor(author);
        BlogPost saved = repository.save(post);
        Optional<BlogPost> found = repository.findById(saved.getId());
        assertTrue(found.isPresent());
        assertEquals("FindId", found.get().getTitle());
    }
    
    @Test
    void repository_testBlogPostRepositoryFindAll() {
        User author1 = createTestUser("Author1", "author3@test.com");
        User author2 = createTestUser("Author2", "author4@test.com");
        BlogPost post1 = new BlogPost();
        post1.setTitle("Title1");
        post1.setContent("Content1");
        post1.setAuthor(author1);
        repository.save(post1);
        BlogPost post2 = new BlogPost();
        post2.setTitle("Title2");
        post2.setContent("Content2");
        post2.setAuthor(author2);
        repository.save(post2);
        List<BlogPost> all = repository.findAll();
        assertTrue(all.size() >= 2);
    }

    @Test
    void repository_testBlogPostRepositoryDelete() {
        User author = createTestUser("Author", "author5@test.com");
        BlogPost post = new BlogPost();
        post.setTitle("Del");
        post.setContent("Content");
        post.setAuthor(author);
        BlogPost saved = repository.save(post);
        repository.deleteById(saved.getId());
        assertTrue(repository.findById(saved.getId()).isEmpty());
    }
}
