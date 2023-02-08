package com.example.hospital_management_system;

public class nurseData {
    public String getNurseID() {
        return nurseID;
    }

    public void setNurseID(String nurseID) {
        this.nurseID = nurseID;
    }

    public String getNurseName() {
        return nurseName;
    }

    public void setNurseName(String nurseName) {
        this.nurseName = nurseName;
    }

    public String getNurseUsername() {
        return nurseUsername;
    }

    public void setNurseUsername(String nurseUsername) {
        this.nurseUsername = nurseUsername;
    }

    public String getNurseEmail() {
        return nurseEmail;
    }

    public void setNurseEmail(String nurseEmail) {
        this.nurseEmail = nurseEmail;
    }

    public String getGender() {
        return Gender;
    }

    public void setGender(String gender) {
        Gender = gender;
    }

    public String getNursePhoneNo() {
        return nursePhoneNo;
    }

    public void setNursePhoneNo(String nursePhoneNo) {
        this.nursePhoneNo = nursePhoneNo;
    }

    public String
            nurseID;
    public String nurseName;

    public String getNurseSalary() {
        return nurseSalary;
    }

    public void setNurseSalary(String nurseSalary) {
        this.nurseSalary = nurseSalary;
    }

    public String nurseSalary;

    public nurseData(String nurseID,
                     String nurseName,
                     String gender,
                     String nurseEmail,
                     String nurseUsername,
                     String nursePhoneNo,
                     String nurseSalary) {
        this.nurseID = nurseID;
        this.nurseName = nurseName;
        this.nurseUsername = nurseUsername;
        this.nurseEmail = nurseEmail;
        Gender = gender;
        this.nursePhoneNo = nursePhoneNo;
        this.nurseSalary = nurseSalary;
    }

    public String nurseUsername;
    public String nurseEmail;
    public String Gender;
    public String nursePhoneNo;
}
