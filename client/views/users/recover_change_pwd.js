Template.recoverChangePwd.helpers({

  resetPassword: function(t){

    if (window.location.href.indexOf('users/recoverChangePwd') > -1){
      var parts = window.location.href.split('/');
      var resetPasswordToken = parts.pop() || parts.pop();
    }
    if (resetPasswordToken != null && resetPasswordToken != ''
    && resetPasswordToken != undefined
    && resetPasswordToken != 'recoverChangePwd' ){
      Session.set('resetToken', resetPasswordToken);
      Session.set('resetPassword', true);
    } else {
      Session.set('resetToken', null);
      Session.set('resetPassword', false);
    }
    return Session.get('resetPassword');
  }
});

Template.recoverChangePwd.events = {
  'submit #new-password': function(e, t){
    e.preventDefault();

    var newPassword = $(e.target).find('[name=new-password-password]').val();

    Accounts.resetPassword(Session.get('resetToken'), newPassword, function(error){
      if(error){
        MeteorisFlash.set('danger', 'Unable to reset password');
      } else {
        MeteorisFlash.set('success', 'Reset Password Successful! ');
        Router.go('recoverConfirm');
      }
    });

    return true;
  }
};
