sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("com.ak.sapui5app.controller.View9", {
        onInit() {
        },

        OnGoBack: function () {
            history.go(-1);
        },

        goToView10: function () {

            this.getOwnerComponent().getRouter().navTo("RouteView10")
        }

    });
});
