import { IoCloseOutline, IoMapOutline } from 'react-icons/io5';
import { useDispatch, useSelector } from 'react-redux';

import { getCampers } from '../../store/camperOps.js';
import {
  clearFilters,
  selectFilters,
  selectLocation,
  setFilter,
  setLocation,
} from '../../store/searchSlice.js';
import css from './FilterForm.module.css';

const FORM_OPTIONS = [
  { value: 'alcove', label: 'Alcove' },
  { value: 'panelTruck', label: 'Panel Van' },
  { value: 'fullyIntegrated', label: 'Integrated' },
  { value: 'semiIntegrated', label: 'Semi Integrated' },
];

const ENGINE_OPTIONS = [
  { value: 'diesel', label: 'Diesel' },
  { value: 'petrol', label: 'Petrol' },
  { value: 'hybrid', label: 'Hybrid' },
  { value: 'electric', label: 'Electric' },
];

const TRANSMISSION_OPTIONS = [
  { value: 'automatic', label: 'Automatic' },
  { value: 'manual', label: 'Manual' },
];

const RadioGroup = ({ name, options, value, onChange }) => (
  <div className={css.radioList}>
    {options.map((opt) => (
      <label key={opt.value} className={css.radioItem}>
        <input
          className={css.radioInput}
          type="radio"
          name={name}
          value={opt.value}
          checked={value === opt.value}
          onChange={onChange}
        />
        <span className={css.radioCircle} />
        <span className={css.radioText}>{opt.label}</span>
      </label>
    ))}
  </div>
);

const FilterForm = () => {
  const dispatch = useDispatch();
  const location = useSelector(selectLocation);
  const filters = useSelector(selectFilters);
  const { form, engine, transmission } = filters;

  const handleSearch = () => dispatch(getCampers(filters));

  const handleClear = () => {
    dispatch(clearFilters());
    dispatch(getCampers());
  };

  return (
    <aside className={css.sidebar}>
      <div className={css.locationGroup}>
        <span className={css.label}>Location</span>
        <div className={css.inputWrapper}>
          <IoMapOutline className={css.inputIcon} />
          <input
            className={css.input}
            type="text"
            value={location}
            onChange={({ target: { value } }) => dispatch(setLocation(value))}
            placeholder="Kyiv, Ukraine"
          />
        </div>
      </div>

      <div className={css.filtersSection}>
        <h3 className={css.filtersTitle}>Filters</h3>

        <div className={css.filterGroup}>
          <span className={css.groupLabel}>Camper form</span>
          <RadioGroup
            name="form"
            options={FORM_OPTIONS}
            value={form}
            onChange={({ target: { value } }) => dispatch(setFilter({ key: 'form', value }))}
          />
        </div>

        <div className={css.filterGroup}>
          <span className={css.groupLabel}>Engine</span>
          <RadioGroup
            name="engine"
            options={ENGINE_OPTIONS}
            value={engine}
            onChange={({ target: { value } }) => dispatch(setFilter({ key: 'engine', value }))}
          />
        </div>

        <div className={css.filterGroup}>
          <span className={css.groupLabel}>Transmission</span>
          <RadioGroup
            name="transmission"
            options={TRANSMISSION_OPTIONS}
            value={transmission}
            onChange={(e) => dispatch(setFilter({ key: 'transmission', value: e.target.value }))}
          />
        </div>
      </div>

      <div className={css.buttons}>
        <button className={css.btnSearch} type="button" onClick={handleSearch}>
          Search
        </button>
        <button className={css.btnClear} type="button" onClick={handleClear}>
          <IoCloseOutline size={24} />
          Clear filters
        </button>
      </div>
    </aside>
  );
};

export default FilterForm;
