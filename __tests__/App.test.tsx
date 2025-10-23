import {render, screen} from '@testing-library/react-native';
import App from '../App';


it('simple Basic Test', () => {
    render(<App />  );

    const text = screen.getByText('App');
    expect(text).toBeOnTheScreen();
});


// Snapshot Test

it('simple snapshot test ', () => {

    const sn = render(<App />  ).toJSON();
    expect(sn).toMatchSnapshot();
})







