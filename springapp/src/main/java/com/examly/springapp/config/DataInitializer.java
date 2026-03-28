package com.examly.springapp.config;

import com.examly.springapp.model.User;
import com.examly.springapp.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.core.annotation.Order;

@Component
@Order(1)
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        createTestUsers();
    }

    private void createTestUsers() {
        System.out.println("🔄 Creating test users...");
        
        // Create admin user
        if (!userRepository.existsByEmail("admin@test.com")) {
            User admin = new User();
            admin.setName("Admin User");
            admin.setEmail("admin@test.com");
            admin.setPassword(passwordEncoder.encode("admin123"));
            admin.setRole(User.Role.ADMIN);
            userRepository.save(admin);
            System.out.println("✅ Created admin: admin@test.com / admin123");
        }

        // Create author user
        if (!userRepository.existsByEmail("author@test.com")) {
            User author = new User();
            author.setName("Author User");
            author.setEmail("author@test.com");
            author.setPassword(passwordEncoder.encode("author123"));
            author.setRole(User.Role.AUTHOR);
            userRepository.save(author);
            System.out.println("✅ Created author: author@test.com / author123");
        }

        // Create reader user
        if (!userRepository.existsByEmail("reader@test.com")) {
            User reader = new User();
            reader.setName("Reader User");
            reader.setEmail("reader@test.com");
            reader.setPassword(passwordEncoder.encode("reader123"));
            reader.setRole(User.Role.READER);
            userRepository.save(reader);
            System.out.println("✅ Created reader: reader@test.com / reader123");
        }
        
        System.out.println("✅ Test users ready! Total users: " + userRepository.count());
    }
}