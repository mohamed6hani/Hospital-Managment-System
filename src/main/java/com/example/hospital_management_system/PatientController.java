package com.example.hospital_management_system;

import javafx.event.ActionEvent;
import javafx.fxml.FXML;
import javafx.scene.control.Label;

import java.io.IOException;


public class PatientController {


    @FXML
    protected Label patientName;


    public void switchToLogin(ActionEvent event) throws IOException, NullPointerException{
        MainController.switchFunction(event, MainController.LoginPage);
    }
    
    public void switchToPatientInfoPage(ActionEvent event) throws NullPointerException, IOException { 
        MainController.switchFunction(event, MainController.AccountInfoPatientPage);
    }

}