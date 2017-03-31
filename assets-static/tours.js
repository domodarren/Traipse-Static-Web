(function() {
  var showOrHideLocations;

  showOrHideLocations = function() {
    $('#tour-locations input[type=checkbox]').on('change', function(e) {
      var checkbox;
      checkbox = $(e.target);
      return $("#location_" + (checkbox.val())).slideToggle(500, function(e) {
        return $(this).find(':input').each(function(i, input) {
          return $(input).prop('disabled', !checkbox.is(':checked'));
        });
      });
    });
    return $('a.location.remove_fields').on('click', function(e) {
      var locationId;
      locationId = $(e.target).data('location-id');
      return $("input.location[type=checkbox][value=" + locationId + "]").prop({
        checked: false,
        disabled: true
      });
    });
  };

  $(document).on('ready', showOrHideLocations);

  $(document).on('page:load', showOrHideLocations);

}).call(this);
