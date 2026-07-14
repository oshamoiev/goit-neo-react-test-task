import { useDispatch, useSelector } from 'react-redux';

import { getCampers } from '../../store/camperOps.js';
import { clearFilters, selectFilters, selectLocation, setFilter, setLocation } from '../../store/searchSlice.js';

const FilterForm = () => {
  const dispatch = useDispatch();
  const location = useSelector(selectLocation);
  const filters = useSelector(selectFilters);
  const { form, engine, transmission } = filters;

  return (
    <div>
      <div>
        <label htmlFor="location">Location</label>
        <div className="input-wrapper">
          <input
            type="text"
            id="location"
            value={location}
            onChange={(e) => dispatch(setLocation(e.target.value))}
            placeholder="Kyiv"
          />
        </div>
      </div>

      <div className="filters">
        <h3>Filters</h3>

        <fieldset>
          <legend>Camper form</legend>
          <label>
            <input
              type="radio"
              name="form"
              value="alcove"
              checked={form === 'alcove'}
              onChange={(e) => dispatch(setFilter({ key: 'form', value: e.target.value }))}
            />{' '}
            Alcove
          </label>
          <label>
            <input
              type="radio"
              name="form"
              value="panelTruck"
              checked={form === 'panelTruck'}
              onChange={(e) => dispatch(setFilter({ key: 'form', value: e.target.value }))}
            />{' '}
            Panel Van
          </label>
          <label>
            <input
              type="radio"
              name="form"
              value="fullyIntegrated"
              checked={form === 'fullyIntegrated'}
              onChange={(e) => dispatch(setFilter({ key: 'form', value: e.target.value }))}
            />{' '}
            Integrated
          </label>
          <label>
            <input
              type="radio"
              name="form"
              value="semiIntegrated"
              checked={form === 'semiIntegrated'}
              onChange={(e) => dispatch(setFilter({ key: 'form', value: e.target.value }))}
            />{' '}
            Semi Integrated
          </label>
        </fieldset>

        <fieldset>
          <legend>Engine</legend>
          <label>
            <input
              type="radio"
              name="engine"
              value="diesel"
              checked={engine === 'diesel'}
              onChange={(e) => dispatch(setFilter({ key: 'engine', value: e.target.value }))}
            />{' '}
            Diesel
          </label>
          <label>
            <input
              type="radio"
              name="engine"
              value="petrol"
              checked={engine === 'petrol'}
              onChange={(e) => dispatch(setFilter({ key: 'engine', value: e.target.value }))}
            />{' '}
            Petrol
          </label>
          <label>
            <input
              type="radio"
              name="engine"
              value="hybrid"
              checked={engine === 'hybrid'}
              onChange={(e) => dispatch(setFilter({ key: 'engine', value: e.target.value }))}
            />{' '}
            Hybrid
          </label>
          <label>
            <input
              type="radio"
              name="engine"
              value="electric"
              checked={engine === 'electric'}
              onChange={(e) => dispatch(setFilter({ key: 'engine', value: e.target.value }))}
            />{' '}
            Electric
          </label>
        </fieldset>

        <fieldset>
          <legend>Transmission</legend>
          <label>
            <input
              type="radio"
              name="transmission"
              value="automatic"
              checked={transmission === 'automatic'}
              onChange={(e) => dispatch(setFilter({ key: 'transmission', value: e.target.value }))}
            />{' '}
            Automatic
          </label>
          <label>
            <input
              type="radio"
              name="transmission"
              value="manual"
              checked={transmission === 'manual'}
              onChange={(e) => dispatch(setFilter({ key: 'transmission', value: e.target.value }))}
            />{' '}
            Manual
          </label>
        </fieldset>
      </div>

      <button type="button" onClick={() => dispatch(getCampers(filters))}>Search</button>
      <button type="button" onClick={() => { dispatch(clearFilters()); dispatch(getCampers()); }}>
        ✕ Clear filters
      </button>
    </div>
  );
};

export default FilterForm;
