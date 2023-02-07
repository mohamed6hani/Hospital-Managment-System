package com.example.hospital_management_system;

import java.io.IOException;
import java.net.URL;
import java.util.ResourceBundle;
import javafx.event.ActionEvent;
import javafx.fxml.Initializable;

public class ReceptionistController implements Initializable{

    public void switchToLogin(ActionEvent event) throws IOException, NullPointerException{
        MainController.switchFunction(event, MainController.LoginPage);
    }

    public void ReceptionistAccountInfo(ActionEvent event) throws IOException, NullPointerException {
        MainController.switchFunction(event, MainController.ReceptionistInfoPage);
    }

    public void ReceptionAppointmentPage(ActionEvent event) throws IOException, NullPointerException {
        MainController.switchFunction(event, MainController.ReceptionAppointmentPage);
    }
    
    public void ReceptionPatientInfo(ActionEvent event) throws IOException, NullPointerException {
        MainController.switchFunction(event, MainController.ReceptionistPatientInfo);
    }

    public void ReceptionistDoctorInfo(ActionEvent event) throws IOException, NullPointerException {
        MainController.switchFunction(event, MainController.ReceptionistDoctorInfo);
    }
    @Override
    public void initialize(URL location, ResourceBundle resources) {

    }
    
}
