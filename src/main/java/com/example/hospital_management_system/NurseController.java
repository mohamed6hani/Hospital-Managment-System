package com.example.hospital_management_system;

import java.io.IOException;
import java.net.URL;
import java.util.ResourceBundle;
import javafx.event.ActionEvent;
import javafx.fxml.Initializable;

public class NurseController implements Initializable{

    public void AccountInfoNursePage(ActionEvent event) throws IOException, NullPointerException {
        MainController.switchFunction(event, MainController.AccountInfoNursePage);
    }
    public void switchToLogin(ActionEvent event) throws IOException, NullPointerException {
        MainController.switchFunction(event, MainController.LoginPage);
    }
    public void NursePatientInfo(ActionEvent event) throws IOException, NullPointerException {
        MainController.switchFunction(event, MainController.NursePatientsInfoPage);
    }

    @Override
    public void initialize(URL location, ResourceBundle resources) {

    }
    
}
