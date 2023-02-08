package com.example.hospital_management_system;

public class doctorData {
    public String getDoctorID() {
        return doctorID;
    }

    public void setDoctorID(String doctorID) {
        this.doctorID = doctorID;
    }

    public String getSpecialized() {
        return specialized;
    }

    public void setSpecialized(String specialized) {
        this.specialized = specialized;
    }

    public String getDoctorName() {
        return doctorName;
    }

    public void setDoctorName(String doctorName) {
        this.doctorName = doctorName;
    }

    public String getGender() {
        return Gender;
    }

    public void setGender(String gender) {
        Gender = gender;
    }

    public String getDoctorEmail() {
        return doctorEmail;
    }

    public void setDoctorEmail(String doctorEmail) {
        this.doctorEmail = doctorEmail;
    }

    public String getDoctorUsername() {
        return doctorUsername;
    }

    public void setDoctorUsername(String doctorUsername) {
        this.doctorUsername = doctorUsername;
    }

    public String getDoctorPhoneNo() {
        return doctorPhoneNo;
    }

    public void setDoctorPhoneNo(String doctorPhoneNo) {
        this.doctorPhoneNo = doctorPhoneNo;
    }

    public String getDoctorSalary() {
        return doctorSalary;
    }

    public void setDoctorSalary(String doctorSalary) {
        this.doctorSalary = doctorSalary;
    }

    private String
            doctorID;
    private String specialized;

    public doctorData(String doctorID,
                      String specialized,
                      String doctorName,
                      String gender,
                      String doctorEmail,
                      String doctorUsername,
                      String doctorPhoneNo,
                      String doctorSalary) {
        this.doctorID = doctorID;
        this.specialized = specialized;
        this.doctorName = doctorName;
        Gender = gender;
        this.doctorEmail = doctorEmail;
        this.doctorUsername = doctorUsername;
        this.doctorPhoneNo = doctorPhoneNo;
        this.doctorSalary = doctorSalary;
    }

    private String doctorName;
    private String Gender;
    private String doctorEmail;
    private String doctorUsername;
    private String doctorPhoneNo;
    private String doctorSalary;
}
