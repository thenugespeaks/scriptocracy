Template.userSettingSideMenu.helpers({

  isOrg: function(){
      var isOrg = Meteor.user().profile.isOrg;

      if (isOrg == null){
          isOrg = false;
      } else {
          isOrg = true;
      }
      return isOrg;
  }

});
