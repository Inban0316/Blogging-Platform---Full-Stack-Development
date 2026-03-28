package com.examly.springapp.model;

import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;
import jakarta.validation.Validation;
import jakarta.validation.Validator;
import jakarta.validation.ValidatorFactory;
import jakarta.validation.ConstraintViolation;

import java.util.Set;

class BlogPostTest {
    private final ValidatorFactory factory = Validation.buildDefaultValidatorFactory();
    private final Validator validator = factory.getValidator();

    @Test
    void entity_testBlogPostEntityCreation() {
        User author = new User();
        author.setName("Author");
        author.setEmail("author@test.com");
        author.setPassword("password");
        
        BlogPost post = new BlogPost();
        post.setTitle("Test");
        post.setContent("Some content");
        post.setAuthor(author);
        assertEquals("Test", post.getTitle());
        assertEquals("Some content", post.getContent());
        assertEquals(author, post.getAuthor());
        assertNull(post.getCreatedAt());
    }
    
    @Test
    void entity_testValidationConstraints() {
        BlogPost post = new BlogPost();
        Set<ConstraintViolation<BlogPost>> violations = validator.validate(post);
        assertFalse(violations.isEmpty());
    }
}
