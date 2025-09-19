import { FETCH_USERS_REQUEST, FETCH_USERS_SUCCESS, FETCH_USERS_FAILURE } from './actionTypes';

const fetchUsersRequest = () => ({
  type: FETCH_USERS_REQUEST,
});

const fetchUsersSuccess = (users) => ({
  type: FETCH_USERS_SUCCESS,
  payload: users,
});

const fetchUsersFailure = (error) => ({
  type: FETCH_USERS_FAILURE,
  payload: error,
});

// src/actions/userActions.js
export const fetchUsers = () => {
  return (dispatch) => {
    dispatch({ type: 'FETCH_USERS_REQUEST' });

    fetch('https://jsonplaceholder.typicode.com/users') // ✅ Works publicly
      .then((res) => res.json())
      .then((data) => {
        dispatch({ type: 'FETCH_USERS_SUCCESS', payload: data });
      })
      .catch((error) => {
        dispatch({ type: 'FETCH_USERS_FAILURE', payload: error.message });
      });
  };
};

