sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("com.ak.sapui5app.controller.View5", {
        onInit() {
        },

        OnGoBack: function () {
            history.go(-1);
        },

        goToView6: function () {
            this.getOwnerComponent().getRouter().navTo("RouteView6")
        },

        onInputMode: function () {
            var modevalue = this.byId("oIpMode").getValue();

            // Clear all Labels Email,Phone,Fax
            this.byId("oIpEmail").setRequired(false);
            this.byId("oIpPhone").setRequired(false);
            this.byId("oIpFax").setRequired(false);

            if (modevalue === "Email") {
                this.byId("oIpEmail").setRequired(true);
            }
            if (modevalue === "Phone") {
                this.byId("oIpPhone").setRequired(true);
            }
            if (modevalue === "Fax") {
                this.byId("oIpFax").setRequired(true);
            }
        }


    });
});
