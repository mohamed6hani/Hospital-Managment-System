package com.example.hospital_management_system;

import java.io.IOException;
import java.net.URL;
import java.util.ResourceBundle;
import javafx.event.ActionEvent;
import javafx.fxml.Initializable;

public class DoctorController implements Initializable{

    public void switchToLogin(ActionEvent event) throws IOException, NullPointerException{
        MainController.switchFunction(event, MainController.LoginPage);
    }
    public void switchToAssignPage(ActionEvent event) throws IOException, NullPointerException {
        MainController.switchFunction(event, MainController.AssignTaskPage);
    }
    public void switchToPatientInfoPage(ActionEvent event) throws NullPointerException, IOException {
        MainController.switchFunction(event, MainController.PatientInfoPage);
    }
    public void switchToTreatmentPage(ActionEvent event) throws NullPointerException, IOException {
        MainController.switchFunction(event, MainController.TreatmentPage);
    }
    public void switchToAccountInfo(ActionEvent event) throws NullPointerException, IOException {
        MainController.switchFunction(event, MainController.AccountInfoDoctorPage);
    }

    @Override
    public void initialize(URL location, ResourceBundle resources) {

    }
    
}
