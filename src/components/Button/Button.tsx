import styles from "./Button.module.css";

export default function Button() {
  return (
    
    <>
    <button className={styles.button}>
      Click Me
    </button>

    <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
      Click Me
    </button>
    </>

  );
}