package com.ct.profile.dto;
 
import java.time.LocalDate;
 
public class UserProfileDto {
 
    private Long id;
    private String name;
    private String email;
    private String phone;
    private String gender;
    private LocalDate dob;
 

    public UserProfileDto() {}

    public UserProfileDto(Long id, String name, String email,
                          String phone, String gender, LocalDate dob) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.phone = phone;
        this.gender = gender;
        this.dob = dob;
    }
 
    public Long getId() { return id; }
    public String getName() { return name; }
    public String getEmail() { return email; }
    public String getPhone() { return phone; }
    public String getGender() { return gender; }
    public LocalDate getDob() { return dob; }
 
    public void setId(Long id) { this.id = id; }
    public void setName(String name) { this.name = name; }
    public void setEmail(String email) { this.email = email; }
    public void setPhone(String phone) { this.phone = phone; }
    public void setGender(String gender) { this.gender = gender; }
    public void setDob(LocalDate dob) { this.dob = dob; }
}
 
 