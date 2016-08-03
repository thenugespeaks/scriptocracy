
Template.userAdmin.helpers({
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
  initToolTips: function(){
      Meteor.defer(function() {
          $('[data-toggle="tooltip"]').tooltip();
      });
  },
  myCollection: function () {
          return Meteor.users.find({},{sort: ["createdAt", "desc"]});
  },
  settings: function () {
      //return { fields: ['title', 'type', 'details'] };
      return {
                  showFilter: true,
              fields: [

                            { key: '_id', label: 'X', sortable: false, fn: function(obj) {

                                  return new Handlebars.SafeString('<a data-toggle="modal" href="#modal-delete-opportunity" class="delete-opportunity-link"\
                                   style="line-height: 8px;" \
                                      id="'+obj._id+'-'+obj.scriptID+'"><button class="close">&times;</button></a>');
                                  }
                              },
                              {
                                  key: 'username', label: 'UserName', fn: function(val, obj) {
                                      return new Handlebars.SafeString('<a data-toggle="modal" href="#modal-user-detail" class="user-detail-link" id="'+obj._id+'">'+obj.username + '</a>');

                                  }
                              },
                              {
                                  key: 'address', label: 'email', fn: function(val, obj) {
                                      return obj.emails[0].address;
                                  }
                              },
                          { key: 'createdAt', label: 'Created', fn: function(val, obj) {
                                      return moment(obj.createdAt).format('MM/DD/YYYY');
                              }
                          },
                          { key: 'lastlogin', label: 'Last login', fn: function(val, obj) {
                                      return obj.profile.lastlogin;
                              }
                          }

                      ]
          };

  },
  getInvitations: function(){

      return Invitations.find({invitationHost: Meteor.userId()});
  },
  getUserName: function(email){
      var strUserName = ' <b>(' + Meteor.users.findOne({'emails.0.address': email}).profile.name + ')</b>';
      return strUserName;
  },
  getStatus: function(status){
      if (status == 'sent'){
          return new Handlebars.SafeString('<span class="col-md-2 label label-invitation-status label-warning">'+status+'</span>');
      } else if (status == 'accepted') {
          return new Handlebars.SafeString('<span class="col-md-2 label label-invitation-status label-success">'+status+'</span>');
      } else {
          return new Handlebars.SafeString('<span class="col-md-2 label label-invitation-status label-default">'+status+'</span>');
      }


  }

});


Template.userAdmin.events = {
  'submit form': function(e, t){
    e.preventDefault();

    var chkWritingMod = $('#chkWritingMod').is(':checked');
    var chkCastingMod = $('#chkCastingMod').is(':checked');

    var hasCasting, hasWriting

    if (chkCastingMod){
        hasCasting = true;
    } else {hasCasting = false;}

    if (chkWritingMod){
        hasWriting = true;
    } else {hasWriting = false;}


    var invitationProperties = {
        Email: $(e.target).find('[name=txtInviteUsers]').val(),
        hasCasting: hasCasting,
        hasWriting: hasWriting,
        invitationHost: Meteor.userId()
    }

        //function call to collections/usersettings.js
        Meteor.call('sendInvitations', invitationProperties,
        function(error, id) {
          if (error) {
            //display error to user
            MeteorisFlash.set('danger', error.message);
            throwError(error.reason);
            }
            else {
              MeteorisFlash.set('success', 'Your invitations have been sucessfully sent.');
            }
          });


        return true;
    },
    'click .user-detail-link': function(e){
            e.preventDefault();
    		Session.set('userDetailId', e.currentTarget.id);
    		return true;
    },
    'click .deleteInvite': function(e) {
        e.preventDefault();

        if (confirm("Delete this invite?")) {

            var inviteId = this._id;
            //Invitations.remove(inviteId);

            Meteor.call('deleteInvitation', inviteId,
            function(error, id) {
              if (error) {
                //display error to user
                MeteorisFlash.set('danger', error.message);
                throwError(error.reason);
                }
                else {
                  MeteorisFlash.set('success', 'Your invitation was deleted.');
                  Router.go('inviteUsers');
                }
              });


        }
    }
};
