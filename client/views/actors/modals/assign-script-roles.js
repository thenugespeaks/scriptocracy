/*
var getCurrentRolesHelper = function() {
debugger
		var scriptId = Session.get('selectedScriptId');
    if (scriptId){
      if (scriptId != -1) {
        return ScriptRoles.find({scriptID: scriptId});
      }
    } else {
      Session.set('selectedScriptId','-1');
      return false;
    }

};
*/

Template.modalAssignScriptRoles.helpers({
  getActorNameHeader: function(){
     var actor = Actors.findOne({_id: Session.get('actorDetailId')});
     var strActor = actor.FirstName + ' ' + actor.LastName + ' (' + actor.Gender + ')';

     if(actor.ownerId == Meteor.userId()){
       strActor = strActor + '<a href="#actor-edit-link" class="actor-edit-link"> | Edit</a>';
     }
      return strActor;
  },
  getScriptList: function(){
    console.log("getScriptList for user " + Meteor.userId());
    console.log("getScriptList count " + MyScripts.find({userId: Meteor.userId()}).count());
    return MyScripts.find({userId: Meteor.userId()});
   },
    getCurrentRoles: function(){

        var scriptId = Session.get('selectedScriptId');
        if (scriptId){
          if (scriptId != -1) {
            return ScriptRoles.find({scriptID: scriptId});
          }
        } else {
          Session.set('selectedScriptId','-1');
          return false;
        }

        /*
        var selOption = $('#script-list-multi option:selected').val();
        if (selOption === undefined || selOption == '-1'){
            //Session.set('selectedScriptId','-1');
      	  return false;
      } else{
          var scriptId = Session.get('selectedScriptId');
          if (scriptId){
            if (scriptId != -1) {
              return ScriptRoles.find({scriptID: scriptId});
            }
          } else {
            Session.set('selectedScriptId','-1');
            return false;
          }
      }*/


    }

});

Template.modalAssignScriptRoles.events = {
  'change select': function(e) {
		var scriptId = $( "#script-list-multi" ).val();
    Session.set('chkRoleIds', '-1');
    if (scriptId) {
      if (scriptId != -1) {
        Session.set('selectedScriptId',scriptId);
        return true;
        }
      }
     else {
      Session.set('selectedScriptId','-1');
      return false;
    }

	},
    /* check all checkbox */
    'change #chkRole': function(e) {
        e.preventDefault();
        var chkRoleIds = Session.get('chkRoleIds') + ',' + e.target.value;
        Session.set('chkRoleIds', chkRoleIds);
    },
    'click .savebttn': function(e) {
      e.preventDefault();
      var selScriptId = $('#script-list-multi option:selected').val();
      var actorID = $('input[id=hdnActorID]').attr('value');
      var chkRoleIds = Session.get('chkRoleIds')
      chkRoleIds = chkRoleIds.substr(3, chkRoleIds.length);

      Meteor.call('assignActor', selScriptId, actorID, chkRoleIds);
      Session.set('chkRoleIds', '-1');
      Session.set('selectedScriptId','-1');
      //now close the dialog box
      $('#modal-assign-script').modal("hide");
      return true;
    },
    'click .closebttn': function(e) {
      e.preventDefault();
      Session.set('selectedScriptId','-1');
      Session.set('chkRoleIds', '-1');
      $('#modal-assign-script').modal("hide");
      return true;
    },
    'click .chkRole': function(e) {
      e.preventDefault();
      debugger
      var roleId = $('#chkRole').value();
      $('input[id=hdnRoleIDs]').value(roleId) ;
      return true;
    },
    'click .actor-edit-link': function(e) {
  		e.preventDefault();
  		$('#modal-actor-detail').modal("hide");
  		$('.modal-backdrop').remove();
  		Router.go('actorsEdit', {_id: Session.get('actorDetailId')});
  	},
    /* remove all selected item */
    'click #btnRemoveAll': function(e) {
        e.preventDefault();
        var checkboxes = $('.checkAll');
        var checkedLength = 0;
        for (var i = 0; i < checkboxes.length; i++) {
            if (checkboxes[i].checked) {
                checkedLength++;
            }
        }

        if (checkedLength > 0) {
            if (confirm("Are you sure want to remove? (total " + checkedLength + " data will be removed)")) {
                // loop over them all
                for (var i = 0; i < checkboxes.length; i++) {
                    // And stick the checked ones onto an array...
                    if (checkboxes[i].checked) {
                        Router.current().remove($(checkboxes[i]).val());
                    }
                }
            }
        } else {
            MeteorisFlash.set('danger', 'Please Select Some data which You Want to Remove');
        }

        //set checkAll header to uncheck
        $('#checkAll').attr("checked", false);
    },
};
