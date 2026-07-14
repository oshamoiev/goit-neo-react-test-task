const FilterForm = () => {
  return (
    <div>
      <div>
        <label htmlFor="location">Location</label>
        <div className="input-wrapper">
          <input type="text" id="location" />
        </div>
      </div>

      <div className="filters">
        <h3>Filters</h3>

        <fieldset>
          <legend>Camper form</legend>
          <label>
            <input type="radio" name="form" value="alcove" /> Alcove
          </label>
          <label>
            <input type="radio" name="form" value="panel-van" /> Panel Van
          </label>
          <label>
            <input type="radio" name="form" value="integrated" /> Integrated
          </label>
          <label>
            <input type="radio" name="form" value="semi-integrated" /> Semi Integrated
          </label>
        </fieldset>

        <fieldset>
          <legend>Engine</legend>
          <label>
            <input type="radio" name="engine" value="diesel" /> Diesel
          </label>
          <label>
            <input type="radio" name="engine" value="petrol" /> Petrol
          </label>
          <label>
            <input type="radio" name="engine" value="hybrid" /> Hybrid
          </label>
          <label>
            <input type="radio" name="engine" value="electric" /> Electric
          </label>
        </fieldset>

        <fieldset>
          <legend>Transmission</legend>
          <label>
            <input type="radio" name="transmission" value="automatic" /> Automatic
          </label>
          <label>
            <input type="radio" name="transmission" value="manual" /> Manual
          </label>
        </fieldset>
      </div>

      <button type="submit">Search</button>
      <button type="reset">✕ Clear filters</button>
    </div>
  );
};

export default FilterForm;
