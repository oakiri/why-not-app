import * as functions from "firebase-functions";
import * as admin from "firebase-admin";

// Inicializa la conexión del backend con Firebase
admin.initializeApp();
const db = admin.firestore();

// --- NUESTRA PRIMERA FUNCIÓN ---

export const updateOrderStatus = functions.https.onCall(async (data, context) => {
  // 1. Verificación de Seguridad: ¿Quién está llamando a esta función?
  // Si no hay un usuario autenticado, o no es un empleado, denegamos el acceso.
  if (!context.auth || context.auth.token.role !== "empleado") {
    throw new functions.https.HttpsError(
      "unauthenticated",
      "Acción no permitida. Se requiere rol de empleado."
    );
  }

  // 2. Verificación de Datos: ¿Nos han pasado la información necesaria?
  const {orderId, newStatus} = data;
  if (!orderId || !newStatus) {
    throw new functions.https.HttpsError(
      "invalid-argument",
      "Faltan datos. Se requiere 'orderId' y 'newStatus'."
    );
  }

  try {
    // 3. Lógica Principal: Actualizar el documento en Firestore
    const orderRef = db.collection("orders").doc(orderId);
    await orderRef.update({status: newStatus});

    // 4. Devolver una respuesta de éxito
    return {success: true, message: `Pedido ${orderId} actualizado a ${newStatus}`};
  } catch (error) {
    // 5. Manejo de Errores
    console.error("Error al actualizar el pedido:", error);
    throw new functions.https.HttpsError(
      "internal",
      "Ocurrió un error al actualizar el estado del pedido."
    );
  }
});