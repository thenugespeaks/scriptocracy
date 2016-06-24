Template.usersettings.created = function(){
  loadFilePicker('Aa9kl5bRmRhu4n9uTysMsz');
  //can leave out key if its in settings

};

Template.usersettings.helpers({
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
  getUserEmail: function(){
    return Meteor.user().emails[0].address;
  },
  getUserName: function(){
    return Meteor.user().username;
  },
  getProfileName: function(){
    return Meteor.user().profile.name;
  },
  getUserPassword: function(){
    return Meteor.user().services.password;
  },
  getProfilePicture: function() {
    var pic = Meteor.user().profile.image;

    if (pic) {

      return pic;
    } else return '/images/noimage.png';
  }

});


Template.usersettings.events = {
  'submit form': function(e, t){
    e.preventDefault();
    console.log('updating user info');
    //console.log("writing quote submit post id = " + template.data._id);

    //var $email = $(e.target).find('[name=email]').val();
    //var $password = $(e.target).find('[name=password]').val();
    //var $username = $(e.target).find('[name=username]').val();
    var $profilename = $(e.target).find('[name=profilename]').val();

    /*
    var userAttributes = {
      email: $email,
      password: $password,
      username: $username,
      profile: {
        name: $profilename,
        updatedAt: new Date(),
      },
      services: {
        password: $password
      }
    };
    */

    //function call to collections/usersettings.js
    Meteor.call('updateUser', $profilename,
    function(error, id) {
      if (error) {
        //display error to user
        MeteorisFlash.set('danger', error.message);
        throwError(error.reason);
        }
        else {
          MeteorisFlash.set('success', 'Your user settings have been sucessfully updated.');
        }
      });


    return true;
  },
  'click #upload': function () {
    console.log('uploading image');


    filepicker.pick(
    {
      mimetypes: ['image/gif','image/jpeg','image/png'],
      services: ['COMPUTER','DROPBOX','FACEBOOK','IMAGE_SEARCH','URL'],
      multiple: false
    },
    function(InkBlob){
      //var image = Images.findOne({userId:Meteor.userId()});
      Meteor.users.update( { _id: Meteor.userId() }, { $set: { 'profile.image': InkBlob.url, 'profile.updatedAt': new Date() }} );

      console.log('InkBlob.url=' + InkBlob.url);

      //update profile picture
      $('#profile-picture').attr("src", InkBlob.url);

      /*
      if(image){
        Images.update({_id:image._id},
        {
          $set:{
            filepickerId:_.last(InkBlob.url.split("/"))
          }
        });
      }else{
        Images.insert({
          userId:Meteor.userId(),
          filepickerId:_.last(InkBlob.url.split("/")),
          createdAt:new Date() //this isnt guarnteed accurate, but its ok for this simple demo
        });
      }
      */
    },
    function(FPError){
      if(FPError && FPError.code !== 101)
        alert(FPError.toString());
      }
    );
  }
};
