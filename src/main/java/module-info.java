module com.example.hospital_management_system {
    requires transitive javafx.controls;
    requires javafx.fxml;
    requires javafx.web;

    requires org.controlsfx.controls;
    requires com.dlsc.formsfx;
    // requires validatorfx;
    requires org.kordamp.bootstrapfx.core;
    requires eu.hansolo.tilesfx;
    requires com.almasb.fxgl.all;
    requires transitive java.sql;
    requires mysql.connector.j;

    opens com.example.hospital_management_system to javafx.fxml;
    exports com.example.hospital_management_system;
}