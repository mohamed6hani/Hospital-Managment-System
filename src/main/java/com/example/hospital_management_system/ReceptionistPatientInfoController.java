package com.example.hospital_management_system;

import java.io.IOException;
import java.net.URL;
import java.util.ResourceBundle;

import javafx.event.ActionEvent;
import javafx.fxml.Initializable;

public class ReceptionistPatientInfoController implements Initializable {

    public void switchToReceptionistPage(ActionEvent event) throws IOException, NullPointerException {
        MainController.switchFunction(event, MainController.ReceptionistPage);
    }


    @Override
    public void initialize(URL location, ResourceBundle resources) {
    }
    
}
