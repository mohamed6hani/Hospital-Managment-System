package com.example.hospital_management_system;

import java.io.IOException;
import java.net.URL;
import java.util.ResourceBundle;

import javafx.event.ActionEvent;
import javafx.fxml.Initializable;

public class FinanceController implements Initializable{

    public void switchToLogin(ActionEvent event) throws IOException, NullPointerException{
        MainController.switchFunction(event, MainController.LoginPage);
    }

    public void switchToAccountInfo (ActionEvent event) throws IOException, NullPointerException {
        MainController.switchFunction(event, MainController.FinanceAccountInfo);
    }

    public void ReceptionistInfoFinance(ActionEvent event) throws IOException, NullPointerException {
        MainController.switchFunction(event, MainController.FinanceReceptionInfo);
    }
    public void DoctorInfoFinance(ActionEvent event) throws IOException, NullPointerException {
        MainController.switchFunction(event, MainController.FinanceDoctorInfo);
    }
    public void NurseInfoFinance(ActionEvent event) throws IOException, NullPointerException {
        MainController.switchFunction(event, MainController.FinanceNurseInfo);
    }
    public void FinanceInfoFinance(ActionEvent event) throws IOException, NullPointerException {
        MainController.switchFunction(event, MainController.FinanceInfo);
    }
    public void PatientInfoFinance(ActionEvent event) throws IOException, NullPointerException {
        MainController.switchFunction(event, MainController.FinacePatientInfo);
    }

    public void CreateAccount (ActionEvent event) throws IOException, NullPointerException {
        MainController.switchFunction(event, MainController.CreateAccount);
    }
    @Override
    public void initialize(URL location, ResourceBundle resources) {

    }
    
}
