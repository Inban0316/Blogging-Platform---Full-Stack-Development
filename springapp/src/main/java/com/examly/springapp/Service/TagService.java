package com.examly.springapp.Service;

import org.springframework.stereotype.Service;

import com.examly.springapp.Model.Tag;
import com.examly.springapp.Repo.TagRepository;

import java.util.List;

@Service
public class TagService {

    private final TagRepository tagRepository;

    public TagService(TagRepository tagRepository) {
        this.tagRepository = tagRepository;
    }

    // Create tag
    public Tag createTag(Tag tag) {
        return tagRepository.save(tag);
    }

    // Get all tags
    public List<Tag> getAllTags() {
        return tagRepository.findAll();
    }

    // Get tag by id
    public Tag getTagById(Long id) {
        return tagRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Tag not found"));
    }

    // Update tag
    public Tag updateTag(Long id, Tag tagDetails) {
        Tag tag = getTagById(id);
        tag.setName(tagDetails.getName());
        return tagRepository.save(tag);
    }

    // Delete tag
    public void deleteTag(Long id) {
        tagRepository.deleteById(id);
    }
}
