package com.example.hospital_management_system;

import java.io.IOException;
import java.net.URL;
import java.sql.*;
import java.util.ResourceBundle;
import javafx.event.ActionEvent;
import javafx.fxml.*;
import javafx.fxml.Initializable;
import javafx.scene.control.*;

public class AccountInfoDoctor implements Initializable{

    @FXML
    protected Label doctorID;
    @FXML
    protected Label doctorUsername;
    @FXML
    protected Label doctorName;
    @FXML
    protected Label doctorSalary;
    @FXML
    protected Label specialize;
    @FXML
    protected Label gender;
    @FXML
    protected Label doctorPhoneNo;


    public void switchToDoctorPage(ActionEvent event) throws NullPointerException, IOException{
        MainController.switchFunction(event, MainController.DoctorPage);
    }

    @Override
    public void initialize(URL location, ResourceBundle resources) {

    }

    public void getData(){
        try {
            // String sql = "SELECT * FROM Doctor WHERE doctorUsername = 'test'";
            String sql = "SELECT * FROM doctor WHERE doctorUsername = '" + Person.username + "'";
            Connect con = new Connect();
            Connection conn = con.getConnection();
            Statement state = conn.prepareStatement(sql);
            ResultSet rs = state.executeQuery(sql);
    
            if (rs.next()) {
                String doctorId = rs.getString(1);
                String doctorName1 = rs.getString(3);
                String gender1 = rs.getString(4);
                String doctorUsername1 = rs.getString(6);
                String specialize1 = rs.getString(2);
                String doctorPhoneNo1 = rs.getString(8);
                String doctorSalary1 = rs.getString(9);
    
                doctorID.setText(doctorId);
                doctorName.setText(doctorName1);
                doctorUsername.setText(doctorUsername1);
                specialize.setText(specialize1);
                gender.setText(gender1);
                doctorPhoneNo.setText(doctorPhoneNo1);
                doctorSalary.setText(doctorSalary1);
            }
    
            
            else {
                System.out.println("No data found!");
            }
    
        } catch (Exception e) {
            System.out.println("ERROR: " + e);
    
        }
    
}
}
