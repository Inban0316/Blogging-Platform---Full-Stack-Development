package com.examly.springapp.Service;



import org.springframework.stereotype.Service;

import com.examly.springapp.Model.Post;
import com.examly.springapp.Repo.PostRepository;

import java.util.List;

@Service
public class PostService {

    private final PostRepository postRepository;

    public PostService(PostRepository postRepository) {
        this.postRepository = postRepository;
    }

    // Create post
    public Post createPost(Post post) {
        return postRepository.save(post);
    }

    // Get all posts
    public List<Post> getAllPosts() {
        return postRepository.findAll();
    }

    // Get post by id
    public Post getPostById(Long id) {
        return postRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Post not found"));
    }

    // Update post
    public Post updatePost(Long id, Post postDetails) {
        Post post = getPostById(id);
        post.setTitle(postDetails.getTitle());
        post.setContent(postDetails.getContent());
        post.setStatus(postDetails.getStatus());
        post.setTags(postDetails.getTags());
        return postRepository.save(post);
    }

    // Delete post
    public void deletePost(Long id) {
        postRepository.deleteById(id);
    }
}
