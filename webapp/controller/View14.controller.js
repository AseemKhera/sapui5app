sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("com.ak.sapui5app.controller.View14", {
        onInit() {
        },

        OnGoBack: function () {
            history.go(-1);
        },

        goToView15: function () {

            this.getOwnerComponent().getRouter().navTo("RouteView15")
        }

    });
});