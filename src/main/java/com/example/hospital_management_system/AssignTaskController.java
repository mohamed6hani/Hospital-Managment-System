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
import javafx.scene.control.ToggleButton;
import javafx.scene.paint.Color;
import javafx.scene.text.Font;
import javafx.scene.text.FontWeight;

public class AssignTaskController implements Initializable{

    public void switchToDoctorPage(ActionEvent event) throws NullPointerException, IOException{
        MainController.switchFunction(event, MainController.DoctorPage);
    }
    
    @FXML
    private Label errorUsername;
    @FXML
    private TextField Nurse_Username;

    @FXML
    private Label errorTask;
    @FXML
    private TextField TheTask;

    @FXML
    private Label errorDate;
    @FXML
    private DatePicker deadline;

    public void assign() {
        Boolean NurseUsername_isEmpty = Nurse_Username.getText().isBlank();
        Boolean TheTask_isEmpty = TheTask.getText().isBlank();
        LocalDate deadline_isEmpty = deadline.getValue();

        if (NurseUsername_isEmpty){
            errorUsername.setOpacity(1);
            errorUsername.setText("Please enter a nurse username!");
        }
        
        if (!NurseUsername_isEmpty)
            errorUsername.setOpacity(0);
        
        if (TheTask_isEmpty){
            errorTask.setOpacity(1);
            errorTask.setText("Please assign a task to the nurse!");
        }
        
        if (!TheTask_isEmpty)
            errorTask.setOpacity(0);

        if (deadline_isEmpty == null){
            errorDate.setOpacity(1);
            errorDate.setText("Please assign a deadline for the nurse!");
        }
        
        if (deadline_isEmpty != null) 
            errorDate.setOpacity(0);
    }

    // Java CSS //

    @FXML
    public ToggleButton urgent;

    String buttonColorRed = "-fx-background-color: #ff0000; ";
    Font buttonStyleBold = Font.font(null, FontWeight.BOLD, null, 12);
    Font NormalFont = Font.font(null, null, null, 12);

    public void urgentButton() {
        
        if (!urgent.getStyle().contains(buttonColorRed)) {
            urgent.setStyle(buttonColorRed);
            urgent.setTextFill(Color.WHITE);
        }
        if (urgent.getFont() != buttonStyleBold) {
            urgent.setFont(buttonStyleBold);
        }
        else {
            urgent.setFont(NormalFont);
            urgent.setStyle(null);
            urgent.setTextFill(Color.BLACK);
        }
    }

    @Override
    public void initialize(URL location, ResourceBundle resources) {
        
    }
    
}
