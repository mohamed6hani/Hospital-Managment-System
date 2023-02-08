package com.example.hospital_management_system;

public class recepData {
    public recepData(String recepID,
                     String recepName,
                     String recepEmail,
                     String recepUsername,
                     String gender,
                     String recepPhoneNo) {
        this.recepID = recepID;
        this.recepName = recepName;
        this.recepEmail = recepEmail;
        this.recepUsername = recepUsername;
        Gender = gender;
        this.recepPhoneNo = recepPhoneNo;
    }

    public String
            recepID;
    public String recepName;

    public String getRecepID() {
        return recepID;
    }

    public void setRecepID(String recepID) {
        this.recepID = recepID;
    }

    public String getRecepName() {
        return recepName;
    }

    public void setRecepName(String recepName) {
        this.recepName = recepName;
    }

    public String getRecepEmail() {
        return recepEmail;
    }

    public void setRecepEmail(String recepEmail) {
        this.recepEmail = recepEmail;
    }

    public String getRecepUsername() {
        return recepUsername;
    }

    public void setRecepUsername(String recepUsername) {
        this.recepUsername = recepUsername;
    }

    public String getGender() {
        return Gender;
    }

    public void setGender(String gender) {
        Gender = gender;
    }

    public String getRecepPhoneNo() {
        return recepPhoneNo;
    }

    public void setRecepPhoneNo(String recepPhoneNo) {
        this.recepPhoneNo = recepPhoneNo;
    }

    public String recepEmail;
    public String recepUsername;
    public String Gender;
    public String recepPhoneNo;
}
