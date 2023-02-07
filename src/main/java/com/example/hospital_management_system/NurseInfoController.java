package com.example.hospital_management_system;

import java.io.IOException;
import java.net.URL;
import java.sql.*;
import java.util.ResourceBundle;
import javafx.event.ActionEvent;
import javafx.fxml.*;
import javafx.scene.control.*;

public class NurseInfoController implements Initializable {
    @FXML
    protected Label nurseID;
    @FXML
    protected Label nurseName;
    @FXML
    protected Label nurseUsername; 
    @FXML
    protected Label nursePhoneNo; 
    @FXML
    protected Label gender; 
    @FXML
    protected Label nurseSalary;

    public void switchToNursePage(ActionEvent event) throws NullPointerException, IOException{
        MainController.switchFunction(event, MainController.NursePage);
    }

    @Override
    public void initialize(URL location, ResourceBundle resources) {

    }
    public void getData(){
        try {

            String sql = "SELECT * FROM nurse WHERE nurseUsername = '" + Person.username + "'";
            Connect con = new Connect();
            Connection conn = con.getConnection();
            Statement state = conn.prepareStatement(sql);
            ResultSet rs = state.executeQuery(sql);
    
            if (rs.next()) {
                String nurseId = rs.getString(1);
                String nurseName1 = rs.getString(2);
                String gender1 = rs.getString(3);
                String nurseUsername1 = rs.getString(5);
                String nursePhoneNo1 = rs.getString(7);
                String nurseSalary1 = rs.getString(8);
    
                nurseID.setText(nurseId);
                nurseName.setText(nurseName1);
                nurseUsername.setText(nurseUsername1);
                gender.setText(gender1);
                nursePhoneNo.setText(nursePhoneNo1);
                nurseSalary.setText("$" + nurseSalary1);
            }
    
            
            else {
                System.out.println("No data found!");
            }
    
        } catch (Exception e) {
            System.out.println("ERROR: " + e);
    
        }
    
}
    
}
