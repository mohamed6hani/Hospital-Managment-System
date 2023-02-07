package com.example.hospital_management_system;

import java.io.IOException;
import java.net.URL;
import java.sql.*;
import java.util.ResourceBundle;
import javafx.event.ActionEvent;
import javafx.fxml.*;
import javafx.fxml.Initializable;
import javafx.scene.control.*;

public class ReceptionInfoPage implements Initializable {
    @FXML
    protected Label receptionistID;
    @FXML
    protected Label receptionistName;
    @FXML
    protected Label receptionistUsername; 
    @FXML
    protected Label receptionistPhoneNo; 
    @FXML
    protected Label gender; 

    public void switchToReceptionistPage(ActionEvent event) throws IOException, NullPointerException {
        MainController.switchFunction(event, MainController.ReceptionistPage);
    }

    public void PatientInfoReception(ActionEvent event) throws IOException, NullPointerException {
        MainController.switchFunction(event, MainController.ReceptionistPatientInfo);
    }
    @Override
    public void initialize(URL location, ResourceBundle resources) {

    }
    public void getData(){
        try {
            String sql = "SELECT * FROM receptionist WHERE recepUsername = '" + Person.username + "'";
            Connect con = new Connect();
            Connection conn = con.getConnection();
            Statement state = conn.prepareStatement(sql);
            ResultSet rs = state.executeQuery(sql);
    
            if (rs.next()) {
                String receptionistId = rs.getString(1);
                String receptionistName1 = rs.getString(2);
                String gender1 = rs.getString(6);
                String receptionistUsername1 = rs.getString(4);
                String receptionistPhoneNo1 = rs.getString(7);
                
    
                receptionistID.setText(receptionistId);
                receptionistName.setText(receptionistName1);
                receptionistUsername.setText(receptionistUsername1);
                gender.setText(gender1);
                receptionistPhoneNo.setText(receptionistPhoneNo1);
                
            }
            else {
                System.out.println("No data found!");
            }
    
        } catch (Exception e) {
            System.out.println("ERROR: " + e);
    
        }
    
}
    
}
