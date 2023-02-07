package com.example.hospital_management_system;


import java.io.*;
import java.sql.*;
import javafx.event.ActionEvent;
import javafx.fxml.FXML;
import javafx.scene.control.Label;

public class AccountInfoPatient {
    public Person person = new Person();

    // ============================== Variables ======================================== //
    @FXML
    protected Label patientID;
    @FXML
    protected Label patientName;
    @FXML
    protected Label patientUsername;
    @FXML
    protected Label patientIssue; 
    @FXML
    protected Label patientPhoneNo; 
    @FXML
    protected Label gender; 
    @FXML
    protected Label patientBloodGroup; 
    @FXML 
    protected Label patientAddress;

    // ===============================================================================//

    // Back Button //

    public void switchToPatientPage(ActionEvent event) throws NullPointerException, IOException{
        MainController.switchFunction(event, MainController.PatientPage);
    }

    
    // =========================================================================//

    public void getData(){
    try {
        // String sql = "SELECT * FROM Patient WHERE patientUsername = 'test'";
        String sql = "SELECT * FROM Patient WHERE patientUsername = '" + Person.username + "'";
        Connect con = new Connect();
        Connection conn = con.getConnection();
        Statement state = conn.prepareStatement(sql);
        ResultSet rs = state.executeQuery(sql);

        if (rs.next()) {
            String patientId = rs.getString(1);
            String patientName1 = rs.getString(2);
            String gender1 = rs.getString(3);
            String patientUsername1 = rs.getString(5);
            String patientIssue1 = rs.getString(9);
            String patientPhoneNo1 = rs.getString(7);
            String PatientBloodGroup1 = rs.getString(10);
            String PatientAddress1 = rs.getString(8);

            patientID.setText(patientId);
            patientName.setText(patientName1);
            patientUsername.setText(patientUsername1);
            patientIssue.setText(patientIssue1);
            gender.setText(gender1);
            patientPhoneNo.setText(patientPhoneNo1);
            patientBloodGroup.setText(PatientBloodGroup1);
            patientAddress.setText(PatientAddress1);
        }

        
        else {
            System.out.println("No data found!");
        }

    } catch (Exception e) {
        System.out.println("ERROR: " + e);

    }

}
    
}
