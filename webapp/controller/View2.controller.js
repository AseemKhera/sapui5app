sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("com.ak.sapui5app.controller.View2", {
        onInit() {
        },

        OnGoBack: function () {
            // this.getOwnerComponent().getRouter().navTo("RouteView1");
            history.go(-1);
        },

        onSubmit: function () {
            var name = this.getView().byId("oIpName").getValue();
            // alert(name);
            var newHeader = name + ", Welcome to UI World";
            //alert(newHeader);
            this.getView().byId("oTxtHeader").setText(newHeader);

            var align = this.getView().byId("oIpAlign").getValue();
            // alert(align);

            this.getView().byId("oTxtHeader").setTextAlign(align);

            //Disable Input field Name 
            this.getView().byId("oIpName").setEnabled(false);

            //Disable Input field Alignment
            this.getView().byId("oIpAlign").setEnabled(false);

            //Disable Submit Button
            this.getView().byId("oBtnSubmit").setEnabled(false);
        },
        goToView3: function () {
            //alert("Hello World!");
            this.getOwnerComponent().getRouter().navTo("RouteView3")
        }
    });
});
