
Template.acceptInvitation.helpers({
  userId: function() {

    return Meteor.userId();

  },
  isOrg: function(){
      var isOrg = Meteor.user().profile.isOrg;

      if (isOrg == null){
          isOrg = false;
      } else {
          isOrg = true;
      }
      return isOrg;
  },
  getInvitationDetails: function(){
      return Invitations.findOne();
  },
  checkExistingAccount: function(){

      var email = Invitations.findOne().email.trim();
      var exists = Meteor.users.find({'emails.0.address': email}).count();
      if (exists > 0) {
          return true;
      } else {
          return false;
      }
  }

});


Template.acceptInvitation.events = {
    'submit form': function(e, t){
      e.preventDefault();

      var hdnLogin = $(e.target).find('[name=hdnLogin]').val();
      var $email = $(e.target).find('[name=email]').val();
      var $password = $(e.target).find('[name=password]').val();
      var inviteId = $(e.target).find('[name=hdnInviteId]').val();
      var hasWriting = $(e.target).find('[name=hdnHasWriting]').val();
      var hasCasting = $(e.target).find('[name=hdnHasCasting]').val();
      var weeklyOppsReport, dailyOppsReport, weeklyActorReport;

      debugger;
      if (hasWriting == 'true'){
          hasWriting = true;
          weeklyOppsReport = true;
          dailyOppsReport = true;
      } else {
          hasWriting = false;
          weeklyOppsReport = false;
          dailyOppsReport = false;
      }

      if (hasCasting == 'true'){
          hasCasting = true;
          weeklyActorReport = true;
      } else {
          hasCasting = false;
          weeklyActorReport = false;
      }

      Meteor.call('updateInvitationStatus', inviteId.trim(),
      function(error, id) {
        if (error) {
          //display error to user
          MeteorisFlash.set('danger', error.message);
          throwError(error.reason);
          }
          else {
              //capture user agent info and update lastlogin
              var userAgentInfo = {
                  device: getDevice(),
                  browser: getBrowserType(),
                  codeName: navigator.appCodeName,
                  appName: navigator.appName,
                  appVersion: navigator.appVersion,
                  screenWidth: screen.width,
                  screenHeight: screen.height,
                  cookieEnabled: navigator.cookieEnabled,
                  language: navigator.language,
                  platform: navigator.platform
              };
              //update user's profile
              Meteor.users.update({
                  _id: Meteor.userId()
              },
              {$set: {
                  'profile.hasCasting': hasCasting,
                  'profile.hasWriting': hasWriting,
                  'profile.weeklyOppsReport': weeklyOppsReport,
                  'profile.dailyOppsReport': dailyOppsReport,
                  'profile.weeklyActorReport': weeklyActorReport,
                  'profile.userAgentInfo': userAgentInfo
              }});

            MeteorisFlash.set('success', 'Your invitation was successfully accepted.');
          }
        });

      if (hdnLogin == 'login') {
          //login this user
          Meteor.loginWithPassword($email.trim(), $password, function(err) {

            if (err) {
              MeteorisFlash.set('danger', err.message);
            } else {
                //capture user agent info and update lastlogin
                var userAgentInfo = {
                    device: getDevice(),
                    browser: getBrowserType(),
                    codeName: navigator.appCodeName,
                    appName: navigator.appName,
                    appVersion: navigator.appVersion,
                    screenWidth: screen.width,
                    screenHeight: screen.height,
                    cookieEnabled: navigator.cookieEnabled,
                    language: navigator.language,
                    platform: navigator.platform
                };
                //update user's profile
                Meteor.users.update({
                    _id: Meteor.userId()
                },
                {$set: {
                    'profile.hasCasting': hasCasting,
                    'profile.hasWriting': hasWriting,
                    'profile.weeklyOppsReport': weeklyOppsReport,
                    'profile.dailyOppsReport': dailyOppsReport,
                    'profile.weeklyActorReport': weeklyActorReport,
                    'profile.userAgentInfo': userAgentInfo
                }});

              MeteorisFlash.set('success', 'login success');

              if (hasWriting){
                  Router.go('oppsIndex');
              } else {
                  Router.go('actorsIndex');
              }

            }
          });

          return true;

      } else {
          //register user and create new account
          var $email = $(e.target).find('[name=email]').val();
          var $password = $(e.target).find('[name=password]').val();
          var $username = $(e.target).find('[name=username]').val();

          console.log('email: ' + $email + ' | password: ' + $password + ' | username: ' + $username);

          var register = {
            email: $email,
            password: $password,
            username: $username,
            profile: {
              name: $username,
              createdAt: new Date(),
              updatedAt: new Date(),
              hasCasting: hasCasting,
              hasWriting: hasWriting,
              weeklyOppsReport: weeklyOppsReport,
              dailyOppsReport: dailyOppsReport,
              weeklyActorReport: weeklyActorReport,
            }
          };

          Accounts.createUser(register, function(err) {
            if (err) {
              MeteorisFlash.set('danger', err.message);
              //throwError(err);
              throw new Meteor.Error(err);
            } else {

                //capture user agent info and update lastlogin
                var userAgentInfo = {
                    device: getDevice(),
                    browser: getBrowserType(),
                    codeName: navigator.appCodeName,
                    appName: navigator.appName,
                    appVersion: navigator.appVersion,
                    screenWidth: screen.width,
                    screenHeight: screen.height,
                    cookieEnabled: navigator.cookieEnabled,
                    language: navigator.language,
                    platform: navigator.platform
                };
                //update user's profile
                Meteor.users.update({
                    _id: Meteor.userId()
                },
                {$set: {
                    'profile.hasCasting': hasCasting,
                    'profile.hasWriting': hasWriting,
                    'profile.weeklyOppsReport': weeklyOppsReport,
                    'profile.dailyOppsReport': dailyOppsReport,
                    'profile.weeklyActorReport': weeklyActorReport,
                    'profile.userAgentInfo': userAgentInfo
                }});
              MeteorisFlash.set('success', 'register success');
              if (hasWriting){
                  Router.go('oppsIndex');
              } else {
                  Router.go('actorsIndex');
              }

            }
          });

          return true;
      }


    }
};
