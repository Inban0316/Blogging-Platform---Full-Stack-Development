package com.examly.springapp.config;

import com.examly.springapp.model.*;
import com.examly.springapp.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;
import java.util.Set;

@Component
@Order(2)
public class SampleDataLoader implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private BlogPostRepository blogPostRepository;
    
    @Autowired
    private TagRepository tagRepository;

    @Override
    public void run(String... args) throws Exception {
        if (blogPostRepository.count() == 0) {
            createSamplePosts();
        }
    }

    private void createSamplePosts() {
        System.out.println("🎨 Creating sample blog posts for demo...");

        // Create tags
        Tag reactTag = tagRepository.save(new Tag("React"));
        Tag javaTag = tagRepository.save(new Tag("Java"));
        Tag webDevTag = tagRepository.save(new Tag("Web Development"));
        Tag springTag = tagRepository.save(new Tag("Spring Boot"));

        // Get or create sample user
        User author = userRepository.findByEmail("demo@author.com").orElseGet(() -> {
            User newAuthor = new User();
            newAuthor.setName("Demo Author");
            newAuthor.setEmail("demo@author.com");
            newAuthor.setPassword("encoded");
            newAuthor.setRole(User.Role.AUTHOR);
            return userRepository.save(newAuthor);
        });

        // Sample posts
        createPost(author, "Getting Started with React", 
            "React is a powerful JavaScript library for building user interfaces. In this comprehensive guide, we'll explore the fundamentals of React development, including components, state management, and modern hooks.\n\nReact has revolutionized the way we build web applications by introducing a component-based architecture that promotes reusability and maintainability. Whether you're a beginner or looking to refresh your knowledge, this post will provide valuable insights into React development best practices.",
            Set.of(reactTag, webDevTag), BlogPost.Status.PUBLISHED);

        createPost(author, "Spring Boot Best Practices", 
            "Spring Boot has become the go-to framework for Java developers building enterprise applications. This article covers essential best practices for Spring Boot development, including project structure, configuration management, and testing strategies.\n\nWe'll dive deep into topics like dependency injection, auto-configuration, and how to leverage Spring Boot's powerful features to build scalable and maintainable applications. Learn how to optimize your Spring Boot applications for production environments.",
            Set.of(javaTag, springTag), BlogPost.Status.PUBLISHED);

        createPost(author, "Modern Web Development Trends", 
            "The web development landscape is constantly evolving. In this post, we explore the latest trends shaping the future of web development, including JAMstack architecture, serverless computing, and progressive web applications.\n\nStay ahead of the curve by understanding these emerging technologies and how they can improve your development workflow. We'll also discuss the importance of performance optimization and user experience in modern web applications.",
            Set.of(webDevTag, reactTag), BlogPost.Status.PUBLISHED);

        createPost(author, "Building RESTful APIs with Spring Boot", 
            "Learn how to design and implement robust RESTful APIs using Spring Boot. This tutorial covers everything from basic CRUD operations to advanced topics like authentication, validation, and error handling.\n\nWe'll build a complete API from scratch, demonstrating best practices for API design, documentation with Swagger, and testing strategies. Perfect for developers looking to master backend development with Spring Boot.",
            Set.of(javaTag, springTag, webDevTag), BlogPost.Status.PUBLISHED);

        createPost(author, "Draft: Upcoming Features in React 18", 
            "This is a draft post about the exciting new features coming in React 18. We'll explore concurrent rendering, automatic batching, and the new Suspense capabilities.\n\nThis post is still being written and will be published soon with more detailed examples and code snippets.",
            Set.of(reactTag), BlogPost.Status.DRAFT);

        System.out.println("✅ Sample blog posts created successfully!");
    }

    private void createPost(User author, String title, String content, Set<Tag> tags, BlogPost.Status status) {
        BlogPost post = new BlogPost();
        post.setAuthor(author);
        post.setTitle(title);
        post.setContent(content);
        post.setStatus(status);
        post.setTags(tags);
        blogPostRepository.save(post);
    }
}