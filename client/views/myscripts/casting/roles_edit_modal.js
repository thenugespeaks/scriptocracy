
Template.rolesEditModal.helpers({

	getScriptList: function(){
    //console.log("getScriptList for user " + Meteor.userId());
    //console.log("getScriptList count " + MyScripts.find({userId: Meteor.userId()}).count());
	return MyScripts.find({userId: Meteor.userId()}, {title: 1},{ sort: ['title','asc']});
  },
  hasRoles: function() {
  	var roleCount = ScriptRoles.find({scriptID: Session.get('selectedScriptId')}).count();
	if (roleCount > 0){
		return true;
	} else return false;
  },
  initToolTips: function(){
	  Meteor.defer(function() {
		  $('[data-toggle="tooltip"]').tooltip();
	  });
  },
   getRoleToEdit: function() {
   		return ScriptRoles.find({_id: Session.get('selectedRoleID')});
   },
	getCurrentRoles: function(){

		var scriptId = Session.get('selectedScriptId');
		return ScriptRoles.find({scriptID: scriptId});
	},
	getScriptTitle: function(){
		var scriptId = Session.get('selectedScriptId');
		var mySelScript = MyScripts.findOne({_id: scriptId});
		return mySelScript.title;
	},
	preselectScript: function () {
		Meteor.defer(function() {
			$("#script-project").val(Session.get("selectedScriptId"));

			});
	},
	preselectGender: function(gender){
	 	//preselect dropdowns
		Meteor.defer(function() {
			$("#role-gender-edit").val(gender);
		});
	},
	makeGenderRoleEdit: function(){
		var strGenderMS = '<select id="gender-role-edit" class="gender-role-edit" multiple="multiple" placeholder="Select Gender">';
			strGenderMS = strGenderMS + genderDDItems + '</select>';
			return new Handlebars.SafeString(strGenderMS);

	},
	preselectEthnicity: function(EthnicRegion){
        //preselect dropdowns
		Meteor.defer(function() {
            $('#ethnicity-role-edit').multiselect('select', EthnicRegion);
		});

    },
	makeEthnicityRoleEdit: function(){
		var strEthnicityMS = '<select id="ethnicity-role-edit" class="ethnicity-role-edit" multiple="multiple" placeholder="Search Ethnicity">';
			strEthnicityMS = strEthnicityMS + ethnicityDDItems + '</select>';
			return new Handlebars.SafeString(strEthnicityMS);

	},
	makeRoleRangeEdit: function(ageMin, ageMax){
        Meteor.defer(function() {
            import noUiSlider from '../../includes/nouislider.js';
            var connectSlider = document.getElementById('connectRoleEdit');

            if (ageMin == null || ageMin == '') {
                ageMin = 15;
            }
            if (ageMax == null || ageMax == ''){
                ageMax = 55;
            }

            console.log('init ageMin/ageMax: ' + ageMin + '-' + ageMax);

            noUiSlider.create(connectSlider, {
                start: [ageMin, ageMax],
                connect: true,
                step: 5,
                range: {
                    'min': 0,
                    'max': 100
                }
            });

            var connectBar = document.createElement('div'),
                connectBase = connectSlider.querySelector('.noUi-base');

            // Give the bar a class for styling and add it to the slider.
            connectBar.className += 'connectRoleEdit';
            connectBase.appendChild(connectBar);

            connectSlider.noUiSlider.on('update', function( values, handle, a, b, handlePositions ) {

                var offset = handlePositions[handle];

                // Right offset is 100% - left offset
                if ( handle === 1 ) {
                    offset = 100 - offset;
                }

                // Pick left for the first handle, right for the second.
                connectBar.style[handle ? 'right' : 'left'] = offset + '%';
            });

            var valueMin = document.getElementById('role-edit-min');
            var valueMax = document.getElementById('role-edit-max');

            // When the slider value changes, update the input and span
            connectSlider.noUiSlider.on('update', function( values, handle ) {

                if ( handle ) {

                    valueMax.innerHTML = parseInt(values[handle]);
                } else {
                    valueMin.innerHTML = parseInt(values[handle]);
                }
            });

            connectSlider.noUiSlider.on('set', function(){
          	Session.set('RoleEditAgeMin', document.getElementById('role-edit-min').innerHTML);
              Session.set('RoleEditAgeMax', document.getElementById('role-edit-max').innerHTML);
              //Router.current().searchMega();
          });

          var setButton = document.getElementById('chkClear');

          setButton.addEventListener('click', function(){
          	connectSlider.noUiSlider.set([5,95]);
          });

        });

    }

});

Template.rolesEditModal.events({
	'change select': function(e) {
		var scriptId = $( "#script-project" ).val();
		Session.set('selectedScriptId', scriptId);

	},
	'change #gender-role-multiselect': function (e) {
		var selGender = $('#gender-role-multiselect').val();
		Session.set('roleGenderParms', selGender);
	},
	'change #ethnicity-role-multiselect': function (e) {
		var selEthnicity = $('#ethnicity-role-multiselect').val();
		Session.set('roleEthnicityParms', selEthnicity);
	},
	'click .delete-role': function(e) {
		var scriptRoleID = e.currentTarget.id;
		Meteor.call('deleteScriptRole', scriptRoleID);
		return true;
	},
	'submit form': function(e) {
		e.preventDefault();

		var ageMin =  $('#role-edit-min').text();
        var ageMax =  $('#role-edit-max').text();

		var objRole = {
			roleID: this._id,
			character: $(e.target).find('[name=Character]').val(),
			gender: $('#gender-role-edit').val(),
			ageMin: ageMin,
			ageMax: ageMax,
			ethnicity: $('#ethnicity-role-edit').val(),
			description: $(e.target).find('[name=message]').val()
		}
		//Console.log("opp submit id = " + id);

		//function call to collections/scriptRoles.js
		Meteor.call('editScriptRole', objRole,
			function(error, id) {
				if (error) {
					//display error to user
					throwError(error.reason);
				}
				else {
					MeteorisFlash.set('success', 'Role updated');
					return true;
				}
			});
			$('#modal-role-edit').modal("hide");
	}

});
