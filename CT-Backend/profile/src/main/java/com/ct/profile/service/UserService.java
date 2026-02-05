package com.ct.profile.service;
 
import com.ct.profile.entity.User;
 
public interface UserService {
 
    User registerUser(User user);
 
    User login(String email, String password);
 
    User getUserById(Long id);
}
 