package com.examly.springapp.Entity;

import org.hibernate.annotations.IdGeneratorType;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;

@Entity
@Data
public class BlogPostEntity {

    @Id
    @GeneratedValue
    Private Long id;
    


    
}
