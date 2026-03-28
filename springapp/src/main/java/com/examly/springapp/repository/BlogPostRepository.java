package com.examly.springapp.repository;

import com.examly.springapp.model.BlogPost;
import com.examly.springapp.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface BlogPostRepository extends JpaRepository<BlogPost, Long> {
    List<BlogPost> findByStatus(BlogPost.Status status);
    List<BlogPost> findByStatusOrderByCreatedAtDesc(BlogPost.Status status);
    List<BlogPost> findByAuthor(User author);
    List<BlogPost> findByAuthorIdOrderByCreatedAtDesc(Long authorId);
    
    @Query("SELECT p FROM BlogPost p WHERE p.status = 'PUBLISHED' AND (p.title LIKE %:keyword% OR p.content LIKE %:keyword%)")
    List<BlogPost> findPublishedPostsByKeyword(@Param("keyword") String keyword);
    
    @Query("SELECT p FROM BlogPost p JOIN p.tags t WHERE p.status = 'PUBLISHED' AND t.name = :tagName")
    List<BlogPost> findPublishedPostsByTag(@Param("tagName") String tagName);
    
    List<BlogPost> findByStatusAndTitleContainingIgnoreCaseOrContentContainingIgnoreCase(
            BlogPost.Status status, String title, String content);
    
    @Query("SELECT p FROM BlogPost p JOIN p.tags t WHERE p.status = :status AND LOWER(t.name) = LOWER(:tagName)")
    List<BlogPost> findByStatusAndTagsNameIgnoreCase(@Param("status") BlogPost.Status status, @Param("tagName") String tagName);
    
    @Query("SELECT p FROM BlogPost p WHERE p.status = :status AND LOWER(p.category.name) = LOWER(:categoryName)")
    List<BlogPost> findByStatusAndCategoryNameIgnoreCase(@Param("status") BlogPost.Status status, @Param("categoryName") String categoryName);
}