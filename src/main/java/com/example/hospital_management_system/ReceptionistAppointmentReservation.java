package com.example.hospital_management_system;

import java.io.IOException;
import java.net.URL;
import java.time.LocalDate;
import java.util.ResourceBundle;

import javafx.event.ActionEvent;
import javafx.fxml.FXML;
import javafx.fxml.Initializable;
import javafx.scene.control.DatePicker;
import javafx.scene.control.Label;
import javafx.scene.control.TextField;

public class ReceptionistAppointmentReservation implements Initializable {
    @FXML
    public Label errorPatientID;
    @FXML
    public TextField PatientUsername;

    @FXML
    public Label errorDoctorID;
    @FXML
    public TextField DoctorUsername;

    @FXML
    public Label errorDateAppointment;
    @FXML
    public DatePicker DatePicker;

    public void Reserve() {
        boolean PatientUsername_isEmpty = PatientUsername.getText().isBlank();
        boolean DoctorUsername_isEmpty = DoctorUsername.getText().isBlank();
        LocalDate DatePicker_isEmpty = DatePicker.getValue();

        if (PatientUsername_isEmpty){
            errorPatientID.setOpacity(1);
            errorPatientID.setText("Please enter a Patient username!");
        }
        
        if (!PatientUsername_isEmpty)
            errorPatientID.setOpacity(0);
        
        if (DoctorUsername_isEmpty){
            errorDoctorID.setOpacity(1);
            errorDoctorID.setText("Please enter a Doctor username!");
        }
        
        if (!DoctorUsername_isEmpty)
            errorDoctorID.setOpacity(0);

        if (DatePicker_isEmpty == null){
            errorDateAppointment.setOpacity(1);
            errorDateAppointment.setText("Please assign a Date for the Appointment!");
        }
        
        if (DatePicker_isEmpty != null) 
            errorDateAppointment.setOpacity(0);
    }



    public void switchToReceptionistPage(ActionEvent event) throws IOException, NullPointerException {
        MainController.switchFunction(event, MainController.ReceptionistPage);
    }

    @Override
    public void initialize(URL location, ResourceBundle resources) {
        
    }
    
}
