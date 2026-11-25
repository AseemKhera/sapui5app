sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("com.ak.sapui5app.controller.View10", {
        onInit() {
        },

        OnGoBack: function () {
            history.go(-1);
        },

        goToView11: function () {

            this.getOwnerComponent().getRouter().navTo("RouteView11")
        }

    });
});