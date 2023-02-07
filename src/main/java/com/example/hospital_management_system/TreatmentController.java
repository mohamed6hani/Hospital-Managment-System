package com.example.hospital_management_system;

import java.io.IOException;
import java.net.URL;
import java.util.ResourceBundle;

import javafx.event.ActionEvent;
import javafx.fxml.FXML;
import javafx.fxml.Initializable;
import javafx.scene.control.Label;
import javafx.scene.control.TextArea;
import javafx.scene.control.TextField;

public class TreatmentController implements Initializable {

    @FXML
    private TextArea treatment;
    @FXML
    private Label errorTreatment;

    @FXML
    private TextField PatientUsername;
    @FXML
    private Label errorPatientUsername;

    @FXML
    private TextField DrSignature;
    @FXML
    private Label errorSignature;

    public void switchToDoctorPage(ActionEvent event) throws NullPointerException, IOException{
        MainController.switchFunction(event, MainController.DoctorPage);
    }

    public void send() {
        Boolean treatment_IsEmpty = treatment.getText().isBlank();
        Boolean PatientUsername_isEmpty = PatientUsername.getText().isBlank();
        Boolean DrSignature_isEmpty = DrSignature.getText().isBlank();

        if(treatment_IsEmpty) {
            errorTreatment.setOpacity(1);
            errorTreatment.setText("Please write the treatment for the patient!");
        }
        if (!treatment_IsEmpty)
            errorTreatment.setOpacity(0);
        
        if (PatientUsername_isEmpty) {
            errorPatientUsername.setOpacity(1);
            errorPatientUsername.setText("Please enter patient username!");
        }
        if (!PatientUsername_isEmpty)
            errorPatientUsername.setOpacity(0);

        if (DrSignature_isEmpty) {
            errorSignature.setOpacity(1);
            errorSignature.setText("Please enter your signature!");
        }
        if (!DrSignature_isEmpty)
            errorSignature.setOpacity(0);
    }

    @Override
    public void initialize(URL location, ResourceBundle resources) {
        
    }
    
}
