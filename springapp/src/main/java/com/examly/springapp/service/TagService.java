package com.examly.springapp.service;

import com.examly.springapp.model.Tag;
import com.examly.springapp.repository.TagRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class TagService {

    private final TagRepository tagRepository;

    public TagService(TagRepository tagRepository) {
        this.tagRepository = tagRepository;
    }

    public List<Tag> getAllTags() {
        return tagRepository.findAll();
    }

    public Tag createTag(String name) {
        Optional<Tag> existing = tagRepository.findByName(name);
        return existing.orElseGet(() -> tagRepository.save(new Tag(name)));
    }

    public Tag findOrCreateTag(String name) {
        return createTag(name);
    }
}