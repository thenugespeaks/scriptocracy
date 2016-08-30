Template.usersLogin.events = {
  'submit form': function(e, t){
    e.preventDefault();

    var $email = $(e.target).find('[name=email]').val();
    var $password = $(e.target).find('[name=password]').val();

    Meteor.loginWithPassword($email, $password, function(err) {

      if (err) {
        MeteorisFlash.set('danger', err.message);
      } else {
        MeteorisFlash.set('success', 'login success');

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

        Meteor.users.update({_id: Meteor.userId()},
            {
                $set: {
                    'profile.lastlogin': new Date(),
                    'profile.userAgentInfo': userAgentInfo
                }
            });

        if (Meteor.users.findOne({_id: Meteor.userId()}).profile.hasWriting) {
            //Router.go('dashboard');
          Router.go('oppsIndex');

        } else {
            Router.go('actorsIndex');

        }

      }
    });

    return true;
  }
};
