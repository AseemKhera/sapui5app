sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("com.ak.sapui5app.controller.View3", {
        onInit() {
        },

        OnGoBack: function () {
            // this.getOwnerComponent().getRouter().navTo("RouteView1");
            history.go(-1);
        },


        onInput: function () {
            // alert("Hello World!");
            // Check if there is any character given by user
            if (this.getView().byId("oIpEName").getValue() !== "") {

                //Enable Button
                this.getView().byId("oBtnClick").setEnabled(true);
            } else {
                //Disable Button
                this.getView().byId("oBtnClick").setEnabled(false);

            }


        },

        goToFourth: function () {
            // alert("Hello World!");
            this.getOwnerComponent().getRouter().navTo("RouteView4")
        }
    });
});
