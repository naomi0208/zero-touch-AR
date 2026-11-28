
'use strict';

const productos = [
    {
        nombre: 'Mouse inalámbrico',
        codigo: 'MOU-001',
        precio: 59.90,
        stock: 24,
        minimo: 10,
        archivo: 'mouse.glb'
    },
    {
        nombre: 'Teclado mecánico',
        codigo: 'TEC-002',
        precio: 149.90,
        stock: 5,
        minimo: 10,
        archivo: 'teclado.glb'
    },
    {
        nombre: 'Laptop',
        codigo: 'LAP-003',
        precio: 2499.00,
        stock: 12,
        minimo: 5,
        archivo: 'laptop.glb'
    }
];

const $ = id => document.getElementById(id);

let modo = '';
let indice = 0;
let activo = null;
let scene = null;

function mostrar(i) {
    const p = productos[i];

    $('codigo').textContent = p.codigo;
    $('nombre').textContent = p.nombre;
    $('precio').textContent =
        'S/ ' + p.precio.toFixed(2);
    $('stock').textContent =
        `Stock: ${p.stock} unidades · mínimo: ${p.minimo}`;
    $('estado').textContent =
        p.stock < p.minimo
            ? 'Stock bajo · Reposición requerida'
            : 'Producto disponible';
    $('estado').style.color =
        p.stock < p.minimo
            ? '#b42318'
            : '#14734d';
    $('panel').hidden = false;
}

function entidad(tag, attrs, parent) {
    const e = document.createElement(tag);

    Object.entries(attrs).forEach(([k, v]) => {
        e.setAttribute(k, v);
    });

    parent.appendChild(e);
    return e;
}

function modelo(parent, i, ar) {
    const escalasAR = [
        0.1,   // Mouse
        0.04,  // Teclado
        0.3    // Laptop
    ];

    const escalas3D = [
        0.15,
        0.045,
        0.35
    ];

    const rotacionesAR = [
        '65 0 0',
        '65 0 0',
        '0 -90 -35'
    ];

    const rotaciones3D = [
        '30 0 0',
        '40 0 0',
        '0 -90 -20'
    ];

    const s = ar ? escalasAR[i] : escalas3D[i];

    const e = entidad('a-gltf-model', {
        src: './assets/models/' + productos[i].archivo,
        position: ar
            ? '0 0 0.18'
            : '0 0 -2.4',
        rotation: ar
            ? rotacionesAR[i]
            : rotaciones3D[i],
        scale: `${s} ${s} ${s}`,
        class: 'clickable'
    }, parent);

    e.addEventListener('click', () => {
        if (modo === 'ar' && activo !== e) return;
        mostrar(i);
    });

    e.addEventListener('model-error', () => {
        $('status').textContent =
            'No se pudo cargar ' + productos[i].archivo;
    });

    return e;
}

// Detección de toques sobre modelos en AR
function configurarInteraccionAR() {
    const THREE = AFRAME.THREE;
    const raycaster = new THREE.Raycaster();
    const puntero = new THREE.Vector2();

    document.addEventListener('pointerup', evento => {
        if (modo !== 'ar') return;
        if (!activo || !scene || !scene.camera) return;
        if (!scene.canvas) return;

        if (
            evento.target.closest?.(
                '#panel, #controls, #start, button'
            )
        ) {
            return;
        }

        const mesh = activo.getObject3D('mesh');

        if (!mesh) return;

        const rect = scene.canvas.getBoundingClientRect();

        if (!rect.width || !rect.height) return;

        const x = evento.clientX;
        const y = evento.clientY;

        if (
            x < rect.left ||
            x > rect.right ||
            y < rect.top ||
            y > rect.bottom
        ) {
            return;
        }

        puntero.x =
            ((x - rect.left) / rect.width) * 2 - 1;

        puntero.y =
            -((y - rect.top) / rect.height) * 2 + 1;

        scene.object3D.updateMatrixWorld(true);
        scene.camera.updateMatrixWorld(true);

        raycaster.setFromCamera(
            puntero,
            scene.camera
        );

        const intersecciones =
            raycaster.intersectObject(mesh, true);

        if (intersecciones.length > 0) {
            mostrar(indice);
        }
    }, true);
}

function vista(i) {
    indice =
        (i + productos.length) % productos.length;

    if (activo) {
        activo.remove();
    }

    activo = modelo(scene, indice, false);

    $('panel').hidden = true;

    $('status').textContent =
        productos[indice].nombre +
        ' · Toca el objeto 3D';
}

async function iniciar(ar) {
    if (modo) return;

    $('error').textContent = '';

    if (!window.AFRAME) {
        $('error').textContent =
            'No se cargó A-Frame. Comprueba Internet.';
        return;
    }

    if (ar) {
        if (
            !window.isSecureContext ||
            !navigator.mediaDevices
        ) {
            $('error').textContent =
                'La cámara requiere HTTPS o localhost.';
            return;
        }

        try {
            const r = await fetch(
                './assets/targets.mind'
            );

            if (
                !r.ok ||
                r.headers.get('content-type')
                    ?.includes('text/html')
            ) {
                throw Error();
            }
        } catch {
            $('error').textContent =
                'Falta assets/targets.mind. ' +
                'Compila las tarjetas según el README. ' +
                'Puedes usar la vista 3D.';
            return;
        }
    }

    modo = ar ? 'ar' : 'demo';

    $('start').hidden = true;
    $('controls').hidden = false;
    $('prev').hidden = ar;
    $('next').hidden = ar;

    scene = document.createElement('a-scene');

    scene.setAttribute('embedded', '');

    scene.setAttribute(
        'vr-mode-ui',
        'enabled: false'
    );

    scene.setAttribute(
        'xr-mode-ui',
        'enabled: false'
    );

    scene.setAttribute(
        'device-orientation-permission-ui',
        'enabled: false'
    );

    scene.setAttribute(
        'renderer',
        'colorManagement: true; alpha: true'
    );

    if (ar) {
        scene.setAttribute(
            'mindar-image',
            'imageTargetSrc: ./assets/targets.mind; ' +
            'maxTrack: 1; autoStart: true'
        );

        scene.addEventListener('arReady', () => {
            $('status').textContent =
                'Apunta hacia una tarjeta del catálogo';
        });

        scene.addEventListener('arError', () => {
            $('status').textContent =
                'Error de cámara o seguimiento. ' +
                'Revisa permisos y recarga.';
        });
    } else {
        scene.setAttribute(
            'background',
            'color: #263d55'
        );
    }

    entidad('a-camera', {
        position: '0 0 0',
        'look-controls': 'enabled: false',
        'wasd-controls': 'enabled: false',
        cursor: 'rayOrigin: mouse; fuse: false',
        raycaster: 'objects: .clickable'
    }, scene);

    entidad('a-light', {
        type: 'ambient',
        intensity: '1.3'
    }, scene);

    entidad('a-light', {
        type: 'directional',
        intensity: '2',
        position: '1 3 2'
    }, scene);

    if (ar) {
        productos.forEach((p, i) => {
            const t = entidad('a-entity', {
                'mindar-image-target':
                    'targetIndex: ' + i
            }, scene);

            const m = modelo(t, i, true);

            t.addEventListener('targetFound', () => {
                if (indice !== i) {
                    $('panel').hidden = true;
                }

                activo = m;
                indice = i;

                $('status').textContent =
                    p.nombre + ' · Toca el objeto 3D';
            });

            t.addEventListener('targetLost', () => {
                if (activo === m) {
                    activo = null;

                    $('status').textContent =
                        'Apunta hacia una tarjeta del catálogo';
                }
            });
        });

        $('status').textContent =
            'Iniciando cámara…';
    }

    $('scene').appendChild(scene);

    if (ar) {
        configurarInteraccionAR();
    } else {
        vista(0);
    }
}

$('ar').onclick = () => {
    iniciar(true);
};

$('demo').onclick = () => {
    iniciar(false);
};

$('cerrar').onclick = () => {
    $('panel').hidden = true;
};

$('prev').onclick = () => {
    vista(indice - 1);
};

$('next').onclick = () => {
    vista(indice + 1);
};

$('rotate').onclick = () => {
    if (activo) {
        const r = activo.getAttribute('rotation');

        activo.setAttribute('rotation', {
            x: r.x,
            y: r.y + 45,
            z: r.z
        });
    }
};
