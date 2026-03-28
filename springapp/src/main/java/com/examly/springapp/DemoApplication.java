package com.examly.springapp;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class DemoApplication {

	public static void main(String[] args) {
		System.out.println("Starting Blog Management System...");
		SpringApplication.run(DemoApplication.class, args);
		System.out.println("✅ Backend running on http://localhost:8080");
		System.out.println("✅ Test: http://localhost:8080/api/health");
	}
}


