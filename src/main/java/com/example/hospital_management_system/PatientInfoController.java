package com.example.hospital_management_system;

import java.io.IOException;
import java.net.URL;
import java.util.ResourceBundle;
import javafx.event.ActionEvent;
import javafx.fxml.Initializable;
import javafx.scene.control.Button;

public class PatientInfoController implements Initializable {
    public static Button Back;

    public void switchToDoctorPage(ActionEvent event) throws NullPointerException, IOException{
        MainController.switchFunction(event, MainController.DoctorPage);
    }

    @Override
    public void initialize(URL location, ResourceBundle resources) {

    }
    
}
