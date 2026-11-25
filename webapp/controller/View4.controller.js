sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("com.ak.sapui5app.controller.View4", {
        onInit() {
        },

        OnGoBack: function () {
            // this.getOwnerComponent().getRouter().navTo("RouteView1");
            history.go(-1);
        },

        goToView5: function () {
            this.getOwnerComponent().getRouter().navTo("RouteView5")
        },

        onInputColor: function () {
            var colorvalue = this.byId("oIpColor").getValue();

            // Clear all buttons 
            this.byId("oBtnRed").setType("Default");
            this.byId("oBtnGreen").setType("Default");
            this.byId("oBtnBlue").setType("Default");

            if (colorvalue === "red") {
                this.byId("oBtnRed").setType("Reject");
            }
            if (colorvalue === "green") {
                this.byId("oBtnGreen").setType("Accept");
            }
            if (colorvalue === "blue") {
                this.byId("oBtnBlue").setType("Emphasized");
            }
        }

    });
});
